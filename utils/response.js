exports.response = (data) => {
  const response = {
    status: true,
    code: 0,
    data: null,
  };

  if (data.status === false) {
    response.status = data.status;
    response.message = data.message;
    response.code = data.code;
    response.data = data.data;
    return response;
  }

  response.message = data.message;
  response.data = data.data;
  return response;
};
