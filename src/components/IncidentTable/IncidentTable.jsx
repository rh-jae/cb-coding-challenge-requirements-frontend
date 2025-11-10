import './IncidentTable.css';
import { priorityMap } from '../../utils/priorityMap';
import { getLocationName } from '../../utils/getLocationName';
import PriorityIcon from '../PriorityIcon/PriorityIcon';

const IncidentTable = ({ incidents, locations }) => {
  return (
    <table className='incident-table'>
      <thead>
        <tr>
          <th></th>
          <th>Incident</th>
          <th>Date Time</th>
          <th>Priority</th>
          <th>Location</th>
        </tr>
      </thead>
      <tbody>
        {incidents.map(inc => (
          <tr key={inc.id}>
            <td><PriorityIcon priority={inc.priority} /></td>
            <td>{inc.name}</td>
            <td>
              {
                new Date(inc.datetime).toLocaleString([], {
                  year: 'numeric',
                  month: 'numeric',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  hour12: true
                })
                .replace(' am', ' AM')
                .replace(' pm', ' PM')
              }
            </td>
            <td>{priorityMap[inc.priority]}</td>
            <td>{getLocationName(locations, inc.locationId)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default IncidentTable;