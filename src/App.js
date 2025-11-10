import { useEffect, useState } from 'react';
import api from './api/fake-api.js';
import IncidentTable from './components/IncidentTable/IncidentTable';
import IncidentList from './components/IncidentList/IncidentList';

function App() {
  const [incidents, setIncidents] = useState([]);
  const [locations, setLocations] = useState([]);
  const [width, setWidth] = useState(window.innerWidth);

  const fetchData = async () => {
    const locs = await api.getLocations();
    setLocations(locs);

    let allIncidents = [];
    for (const loc of locs) {
      const inc = await api.getIncidentsByLocationId(loc.id);
      allIncidents = allIncidents.concat(inc);
    }

    const unique = Array.from(new Map(allIncidents.map(i => [i.id, i])).values());

    unique.sort((a, b) => a.priority - b.priority || new Date(b.datetime) - new Date(a.datetime));
    setIncidents(unique);
  }

  useEffect(() => {
    fetchData();

    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div>
      <h1>Incidents</h1>
      {width >= 600
        ? <IncidentTable incidents={incidents} locations={locations} />
        : <IncidentList incidents={incidents} locations={locations} />}
    </div>
  );
}

export default App;
