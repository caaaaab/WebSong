import parse from 'csv-rex/parse';

self.onmessage = async ({ data: { file } }) => {
  try {
    const rows = [];
    const errors = [];

    parse(await file.text(), {
      enqueue({ data, err }) {
        if (err) errors.push(err); //detect errors
        else if (data) rows.push(data); //collect valid rows
      },
    });

    if (errors.length) {
      self.postMessage({ error: errors.map((err) => err.message).join('; ') });
      return;
    } // stop if error

    const datamap = new Map(
      rows.map((row) => [String(row['No.']), row]) //create a map keyed by the 'No.' column
    );

    self.postMessage({ datamap: [...datamap] }); //send the map back to the main thread
  } catch (error) {
    self.postMessage({ error: error.message }); //send error message
  }
};
