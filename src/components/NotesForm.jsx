import styles from './../css/NotesForm.module.css'
import { useState } from "react";

const NotesForm = ({listnotes, setlistNotes})=> {
    const [note,setNote] = useState('')
    const [priority,setPriority] = useState('')
    const [errors,setErrores] = useState({note: '', priority: ''})


    const addNote = (e)=>{
        e.preventDefault()
        const errorsCopy = {...errors}
        !note? errorsCopy.note = "Input vacio" :  errorsCopy.note = '';
        !priority? errorsCopy.priority = 'Importancia no seleccionada': errorsCopy.priority='';
        
        if(!note || !priority){
            setErrores(errorsCopy)
            return;}


        setlistNotes([...listnotes, {note, priority}]) 
        setNote('')
        setPriority('')
        setErrores({note: '', priority: ''})
            
    }

    return (
        <div>
            <form onSubmit={(e)=> addNote(e)}>
                <div>
                    <input type="text" placeholder='Escribe tu nota' className="input-group-text" name="note" id={styles.note} value={note} onChange={e=> setNote(e.target.value)}/>
                    {note == '' && errors.note && <p style={{color: "red"}}>{errors.note}</p>}
                </div>
                <div>
                    <label>Ingrese el grado de prioridad</label>
                    <select className="form-select" name="priority" id={styles.priority} value={priority} onChange={e=> setPriority(e.target.value)}>
                        <option value="---">---</option>
                        <option value="Alta">Alta</option>
                        <option value="Media">Media</option>
                        <option value="Baja">Baja</option>
                    </select>
                    {priority == '' && errors.priority && <p style={{color: "red"}}>{errors.priority}</p>}
                </div>
                <button className={`btn btn-primary ${styles.addBtn}`} >Agregar Nota</button>
            </form>
        </div>
    )
}


export default NotesForm;