/*
import React from "react"
import MenuItem from "../MenuItem"
export default class Menu extends React.Component {
  render() {
    return (
      <div><h1>{this.props.menuName} Menu</h1>
      <MenuItem {...this.props.menuItems[0]}></MenuItem>
      </div>
      )
    }
  }
  */
  import React from "react"
  import MenuItem from "../MenuItem"
  
  const Menu = ({ menuName, menuItems }) => {
    return (
      <div className="menu">
        <h1>{menuName} Menu</h1>
  
        <div className="menuItems">
          {menuItems.map((item) => (
            <MenuItem key={item.itemId} {...item} />
          ))}
        </div>
      </div>
    )
  }
  
  export default Menu;