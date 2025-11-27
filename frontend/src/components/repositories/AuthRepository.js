import Repository from "../repositories/Repository.js";

class AuthRepository {
  async postRegister(payload) {
    const response = await Repository.post("/api/user/register", payload)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error;
      });
    return response;
  }

  async login(payload) {
    const response = await Repository.post("/api/user/login", payload)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error;
      });
    return response;
  }
  async connection() {
    const response = await Repository.get("/api/connection/checkconnection")
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error;
      });
    return response;
  }

  async addevent(payload) {
    const response = await Repository.post("/api/event/addeventdata", payload)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error;
      });
    return response;
  }

  async getEvents() {
    const response = await Repository.get("/api/event/getEvents")
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error;
      });
    return response;
  }

  async updateEvent(eventId, params) {
    const response = await Repository.put(`/api/event/${eventId}`, params)
      .then((res) => {
        return res;
      })
      .catch((err) => {
        console.log(err);
      });
    return response;
  }
}

export default new AuthRepository();
