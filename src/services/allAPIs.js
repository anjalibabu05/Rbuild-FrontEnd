import { serverURL } from "./serverURL";
import { commonAPI } from "./commonAPI";

// 1. add resume details to the server - POST
export const addResumeAPI = async (reqBody) => {
  return await commonAPI('post', `${serverURL}/resumes`, reqBody);
};

// 2. add resume history to the server - POST
export const addResumeHistoryAPI = async (reqBody) => {
  return await commonAPI('post', `${serverURL}/history`, reqBody);
};

// 3. get all resume history - GET
export const getResumeHistoryAPI = async () => {
  return await commonAPI('get', `${serverURL}/history`, "");
};

// 4. delete a resume history by id - DELETE
export const deleteResumeHistoryAPI = async (id) => {
  return await commonAPI('delete', `${serverURL}/history/${id}`, "");
};

// 5. get a single resume for edit - GET
export const getResumeEditAPI = async (id) => {
  return await commonAPI('get', `${serverURL}/history/${id}`, "");
};

// 6. update resume history - PUT
export const updateHistoryAPI = async (id, reqBody) => {
  return await commonAPI('put', `${serverURL}/history/${id}`, reqBody);
};
