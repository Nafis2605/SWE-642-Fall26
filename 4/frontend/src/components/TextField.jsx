/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * One labelled text box with its error message. The survey form uses it for all nine
 * required text boxes so the same markup isn't repeated nine times.
 */

// Props are the values the parent passes in. This component never changes them itself:
// when the user types, it calls onChange and the parent (the survey form) updates its state.
// That is React's one-way data flow.
function TextField({ label, name, value, error, onChange, className, ...rest }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="form-label required">{label}</label>
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={'form-control' + (error ? ' is-invalid' : '')}
        {...rest}
      />
      <div className="invalid-feedback">{error}</div>
    </div>
  );
}

export default TextField;
