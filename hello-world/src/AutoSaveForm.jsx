import {useState, useEffect, useEffectEvent} from 'react'

export const  AutoSaveForm=()=> {
    const [formData, setFormData] = useState({name: '', email: ''})

    const savData =  useEffectEvent(()=>{
        console.log('Saving data...', formData)
    })

    useEffect(()=>{
        const interval = setInterval(()=>{

            savData();

        }, 3000)
        return () => clearInterval(interval)
    },[])




  return (
    <div>
        <form>
            <input
                type="text"
                value={formData.name}
                
                onChange={e => setFormData({...formData,name:e.target.value})}
                placeholder="Name"
            />
            <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                placeholder="Email"
            />
        </form>
    </div>
  )
}

