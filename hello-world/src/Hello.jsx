export const Hello = ({name="usman", age="unknowen", hobbies}) => {
  // const { name, age } = props
    return (
      <div id="container">
        <h2> {name}</h2>
        <h2> {age}</h2>
        <ul>
          {hobbies && hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>
      </div>
    )
}