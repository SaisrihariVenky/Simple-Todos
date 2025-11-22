import './index.css'

const TodoItem = props => {
  const {Userlist, deleteUser} = props
  const {title, id} = Userlist

  const DeleteUser = () => {
    deleteUser(id)
  }

  return (
    <li className="todoitem">
      <p className="todohead">{title}</p>
      <button className="delbtn" type="button" onClick={DeleteUser}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
