export const getLocationName = (locations, id) => {
  const loc = locations.find(l => l.id === id);
  return loc ? loc.name : id;
}