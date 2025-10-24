import axios from "axios";

const prompt = "Generate a simple HTML page with a button that changes color when clicked.";

async function test() {
  try {
    const res = await axios.post("http://localhost:3000/prompt", { prompt });
    console.log(res.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
}

test();