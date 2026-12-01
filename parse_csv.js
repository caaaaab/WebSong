import parse from 'csv-rex/parse';

self.onmessage = async ({ data: { file } }) => {
  try {
    const rows = [];
    const errors = [];

    parse(await file.text(), {
      enqueue({ data, err }) {
        if (err) errors.push(err);
        else if (data) rows.push(data);
      },
    });

    if (errors.length) {
      self.postMessage({ error: errors.map((err) => err.message).join('; ') });
      return;
    }

    const datamap = new Map(
      rows.map((row) => [String(row['No.']), row])
    );

    self.postMessage({ datamap: [...datamap] });
  } catch (error) {
    self.postMessage({ error: error.message });
  }
};
