import {useState} from 'react'

export const AdvanceForm=()=> {
  const [formData, setFormData] = useState({
    agree: "false",
    language: "",
    country: "pak"


  })
  const handleAdvForm = (e) => {
    e.preventDefault();
    console.log(formData);
  }
  const handleChange = (e) => {
    const {name, value, type, checked} = e.target;
    setFormData((prev)=>({
        ...prev,[name]: type === "checkbox" ? checked : value
    }))
  }
  return (
    <div>
        <h2>Advance Form</h2>
        <form onSubmit={handleAdvForm}>
          <p>Please select your favorite Web language:</p>
          <input type="radio" id="html" name="language" value="HTML"  
          checked={formData.language === "HTML"} onChange={handleChange} />
          <label htmlFor="html">HTML</label>
          <br />
          <input type="radio" id="css" name="language" value="CSS" 
          checked={formData.language === "CSS"} onChange={handleChange} />
          <label htmlFor="css">CSS</label>
          <br />
          <input type="radio" id="javascript" name="language" value="JavaScript" 
          checked={formData.language === "JavaScript"} onChange={handleChange} /> 
          <label htmlFor="javascript">JavaScript</label>
          <br />  

          <label>Select your country</label>
          <select name="country"
            onChange={handleChange} 
            value={formData.country}>
            <option value="">Select country</option>
            <option value="pak">pak</option>
            <option value="usa">USA</option>
            <option value="uk">UK</option>
          </select>
          <br />

          <input type="checkbox" placeholder='select checkbox' name='agree' value="" onChange={handleChange} 
          checked={formData.agree} />
          <label htmlFor="username">agree terms and conditions</label><br /> 
          <br />
          <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

