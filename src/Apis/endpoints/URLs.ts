const websiteAddress = window.location.href; //

const isProd = websiteAddress.includes("dLander");

export const BASE_URL = isProd
  ? "https://gateway.dLander.com"
  : "https://gateway.dLander.ir";
