import React from 'react'
import MenuList from './Components/MenuList'

// function MenuList({name, nedan, rebyu}){
//   return(
//     <div>
//       <h2>{name}</h2>
//       <p>{nedan}円</p>
//       <p>★{rebyu}</p>
//     </div>
//   )
// }

const App = () => {

  const Menus = [{
    name:"オムライス",
    nedan:1080,
    rebyu:5,
  }, {
    name:"オムライス2",
    nedan:1000,
    rebyu:4
  }, {
    name:"オムライス3",
    nedan:1500,
    rebyu:1
  }]


  return (

    <>

    <h1>Menus</h1>

    {Menus.map((menu, index) =>
      <MenuList
        key = {index}
        name = {menu.name}
        nedan = {menu.nedan}
        rebyu = {menu.rebyu}
        />
        )}

    </> 
  )
}

export default App