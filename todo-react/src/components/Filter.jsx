
const Filter = ({filter, setFilter}) => {
  return (
    <div className="filter">
        <h2>Filtrar:</h2>
        <div className="filter-options">
            <div>
                <p>Status:</p>
                <select class="input2"value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option class="value" value="All" >Todas</option>
                    <option class="value" value="Completed">Completas</option>
                    <option class="value" value="Incompleted">Incompletas</option>
                </select>
            </div>
        </div>

      
    </div>
  )
}

export default Filter
