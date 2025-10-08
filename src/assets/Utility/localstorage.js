const getLocalStorageData = () => {
  const data = localStorage.getItem("apps");
  if (data) {
    const parseData = JSON.parse(data);
    return parseData;
  } else {
    return [];
  }
};

const addToLocalStorage = (id) => {
  const storedApps = getLocalStorageData();
  if (storedApps.includes(id)) {
    return;
  } else {
    storedApps.push(id);
    const data = JSON.stringify(storedApps);
    localStorage.setItem("apps", data);
  }
};

export { addToLocalStorage, getLocalStorageData };
