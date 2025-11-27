import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { Event, User } from "../models/user.models.js";
import ApiResponse from "../utils/ApiResponse.js";
import jwt from "jsonwebtoken";

export const Connection = (req, res) => {
  res.status(200).send("Server is alive and working!");
};

const generateAccessAndRefreshTokens = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    throw new ApiError(500, "Error generating tokens");
  }
};

const registerUser = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  if ([username, email, password].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "All fields are required");
  }

  const existedUser = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (existedUser) {
    throw new ApiError(409, "User with email");
  }

  const user = await User.create({
    username: username.toLowerCase(),
    email,
    password,
  });

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken "
  );
  if (!createdUser) {
    throw new ApiError(404, "user Not Found while Registering user");
  }

  return res
    .status(201)
    .json(
      new ApiResponse(
        200,
        createdUser,
        "User Registered successfully in Controller"
      )
    );
});

const addevent = asyncHandler(async (req, res) => {
  const { eventName, location, availableSeat, date } = req.body;
  if (!eventName || !location || !availableSeat || !date) {
    return res
      .status(400)
      .json(new ApiResponse(400, "All fields are required"));
  }
  const newEvent = new Event({
    eventName,
    location,
    availableSeat,
    date,
  });
  await newEvent.save();
  return res
    .status(201)
    .json(new ApiResponse(200, newEvent, "Event Added Successfully"));
});

const getEventData = asyncHandler(async (req, res) => {
  try {
    const data = await Event.find();
    if (!data) {
      res.status(401).json({ message: "Data Not Found" });
    }
    res.status(200).json({ data });
  } catch (error) {
    console.log(error);
  }
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password, username } = req.body;
  if (!email && !username) {
    throw new ApiError(400, "Email and Password are Required");
  }
  const loginuser = await User.findOne({
    $or: [{ email }, { password }],
  });

  if (!loginuser) {
    throw new ApiError(404, "Use Not Found");
  }

  const isPassowrdCorrect = await loginuser.isPasswordValid(password);

  if (!isPassowrdCorrect) {
    throw new ApiError(401, "Invalid Password");
  }

  const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(
    loginuser._id
  );
  const loggedUser = await User.findById(loginuser._id).select(
    "-password -refreshToken"
  );

  const options = {
    httpOnly: true,
    secure: true,
  };
  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        200,
        {
          user: loggedUser,
          accessToken,
          refreshToken,
        },
        "User LoggedIn Successfully!!!"
      )
    );
});

const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(
    req.user._id,
    {
      $set: { refreshToken: undefined },
    },
    {
      new: true,
    }
  );
  const options = {
    httpOnly: true,
    secure: true,
  };
  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "User Loged Out"));
});

const refreshAccessToken = asyncHandler(async (req, res) => {
  const incomingRefreshToken =
    req.cookies.refreshToken || req.body.refreshToken;

  if (!incomingRefreshToken) {
    throw new ApiError(401, "Unotherised Request");
  }

  try {
    const decodedToken = jwt.verify(
      incomingRefreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );
    const user = await User.findById(decodedToken?._id);

    if (!user) {
      throw new ApiError(401, "iNvalid refreSh Token");
    }

    if (incomingRefreshToken === user?.refreshToken) {
      throw new ApiError(401, "Refresh Token Is Expired or Invalid");
    }

    const options = {
      httpOnly: true,
      secure: true,
    };
    const { accessToken, newRefreshToken } =
      await generateAccessAndRefreshTokens(user._id);
    return res
      .status(200)
      .cookie("accessToken ", accessToken, options)
      .cookie("refreshToken", newRefreshToken, options)
      .json(
        new ApiResponse(
          200,
          {
            accessToken,
            refreshToken: newRefreshToken,
          },
          "Access Token Refreshed!!"
        )
      );
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid Refresh TOKEN");
  }
});

//Update Event Data
const updateEvent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { eventName, location, availableSeat, date } = req.body;
  const event = await Event.findById(id);

  if (!event) {
    return res.status(401).json(new ApiResponse(404, null, "Event Not Found"));
  }
  if (eventName !== undefined) event.eventName = eventName;
  if (location !== undefined) event.location = location;
  if (availableSeat !== undefined) event.availableSeat = availableSeat;
  if (date !== undefined) event.date = date;

  await event.save();

  return res
    .status(200)
    .json(new ApiResponse(200, event, "Event updated successfully"));
});

export {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  addevent,
  getEventData,
  updateEvent,
};
