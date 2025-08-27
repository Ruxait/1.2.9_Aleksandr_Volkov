import {InputAttributes} from '../Types'

const Input = ({className, id, labelText, ...rest}: InputAttributes) => {
  return (
    <div className={className}>
      <label htmlFor={id}>{labelText}</label>
      <input id={id} {...rest} />
    </div>
  );
}

export default Input