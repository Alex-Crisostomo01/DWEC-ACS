
import http from "./http-axios.js";

class ServicioAficiones {
  getAll() {
    return http.get("/Peticiones");
  }

  get(id) {
    return http.get(`/Peticiones/${id}`);
  }

  create(data) {
    return http.post("/Peticiones", data);
  }

  update(id, data) {
    console.log(id,data)
    return http.put(`/Peticiones/${id}`, data);
  }

  delete(id) {
    return http.delete(`/Peticiones/${id}`);
  }
  
}

export default new ServicioAficiones();