export function log(message: string, data?: any) {
  const entry = {
    time: new Date().toISOString(),
    message,
    data
  };
  console.log(JSON.stringify(entry, null, 2));
}
