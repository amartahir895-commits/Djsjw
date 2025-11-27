import fetch from "node-fetch";

export default async function handler(req, res) {
  const { number } = req.query;

  if (!number) {
    return res.status(400).json({
      success: false,
      error: "Mobile number parameter is required",
      usage: "Use: ?number=03338570120"
    });
  }

  try {
    const apiURL = `https://fam-official.serv00.net/api/database.php?number=${number}`;
    const response = await fetch(apiURL);
    const data = await response.json();

    return res.status(200).json({
      success: true,
      result: data
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.toString()
    });
  }
}
