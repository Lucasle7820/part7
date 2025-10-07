const info = (...params) => {
  const maskedParams = params.map(param => {
    if (typeof param === 'string' && param.includes('mongodb+srv://')) {
      return param.replace(/mongodb\+srv:\/\/[^@]+@/, 'mongodb+srv://***:***@');
    }
    return param;
  });
  console.log(...maskedParams);
};
const error = (...params) => console.error(...params);
module.exports = { info, error };
