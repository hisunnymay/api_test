export default function handler(req, res) {
    if (req.method === 'POST') {
      console.log("Data received from Dify:", req.body);
      // Process your POA data here
      res.status(200).json({ message: 'Success' });
    } else {
      res.status(405).send('Method Not Allowed');
    }
  }