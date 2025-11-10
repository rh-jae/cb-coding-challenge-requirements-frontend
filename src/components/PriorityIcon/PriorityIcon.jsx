
import high from '../../assets/img/alarm-high.svg';
import medium from '../../assets/img/alarm-medium.svg';
import low from '../../assets/img/alarm-low.svg';

const icons = { 1: high, 2: medium, 3: low };

const PriorityIcon = ({ priority }) => {
  return (
    <img src={icons[priority]} alt={`Priority ${priority}`} style={{ width: 24, height: 24 }} />
  );
}

export default PriorityIcon;