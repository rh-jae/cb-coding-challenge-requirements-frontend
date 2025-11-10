import './IncidentList.css';
import { priorityMap } from '../../utils/priorityMap';
import { getLocationName } from '../../utils/getLocationName';
import PriorityIcon from '../PriorityIcon/PriorityIcon';

const IncidentList = ({ incidents, locations }) => {
  return (
    <ul className='incident-list'>
      {incidents.map((incident) => (
        <li key={incident.id} className='incident-list-item'>
          <PriorityIcon priority={incident.priority} />
          <div>
            <div><strong>{incident.name}</strong></div>
            <div>{new Date(incident.datetime).toLocaleString()}</div>
            <div>{priorityMap[incident.priority]}</div>
            <div>{getLocationName(locations, incident.locationId)}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default IncidentList;