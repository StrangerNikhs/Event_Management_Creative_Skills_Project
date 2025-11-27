import AuthRepository from "../repositories/AuthRepository";
import { toast } from "react-toastify";

export const useAuth = () => {
  const RegisterUser = async (payload) => {
    try {
      const response = await AuthRepository.postRegister(payload);
      if (response.status === 200 || response.status === 201) {
        toast.success(response?.data?.message);
        return response;
      }
    } catch (error) {
      toast.error(error?.response?.message);
    }
  };

  const getLogin = async (payload) => {
    try {
      const response = await AuthRepository.login(payload);
      if (response.status === 200) {
        toast.success(response?.data?.message);
        return response;
      }
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
  };

  const getConnection = async () => {
    try {
      const response = await AuthRepository.connection();
      if (response.status === 200) {
        console.log("Server is Alive");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addEventData = async (payload) => {
    try {
      const response = await AuthRepository.addevent(payload);
      if (response.status === 200 || response.status === 201) {
        toast.success(response?.data?.message);
        console.log(response?.data?.message);
        return response;
      }
    } catch (error) {
      toast.error(error?.response?.message);
    }
  };

  const getEventData = async () => {
    try {
      const response = await AuthRepository.getEvents();
      if (response.status === 200) {
        toast.success(response?.data?.message);
        return response;
      }
    } catch (error) {
      toast.error(error?.response?.message);
    }
  };

  const updateEventData = async (eventId, payload) => {
    try {
      const response = await AuthRepository.updateEvent(eventId, payload);
      if (response?.status === 200 || response?.status === 201) {
        toast.success(response?.data?.message);
        return response;
      }
    } catch (error) {
      toast.error(error?.response?.message);
    }
  };

  return {
    getLogin,
    getConnection,
    addEventData,
    getEventData,
    RegisterUser,
    updateEventData,
  };
};
