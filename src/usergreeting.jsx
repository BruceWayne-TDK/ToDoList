import PropTypes from 'prop-types';
import DefaultProps from 'default-props'

function UserGreeting(props){ 
    const fruits = [{id: 1, name: "apple", cal: 95},
                     {id: 2, name: "banana", cal:45},
                      {id: 3, name: "strawberry", cal:105},
                       {id: 4, name: "cocunut", cal:159}, 
                       {id: 5, name: "pineapple", cal:37}];


   fruits.sort((a,b) => a.name.localeCompare(b.name)); //Alphabetical sort
   fruits.sort((b,a) => a.name.localeCompare(b.name)); //Reverse ABS
   fruits.sort((a,b) => a.cal - b.cal); //Ascending order
   fruits.sort((b,a) => a.cal - b.cal); //Descending order

   const LowCalFruits = fruits.filter(fruit => fruit.cal < 100);
   const HighCalFruits = fruits.filter(fruit => fruit.cal > 100);
   


    const listItems = fruits.map((fruit) => <li key={fruit.id}>{fruit.name}: &nbsp; <b>{fruit.cal} </b> </li>)
         const listItemsL = LowCalFruits.map((LowCalFruit) => <li key={LowCalFruit.id}>{LowCalFruit.name}: &nbsp; <b>{LowCalFruit.cal} </b> </li>)
          const listItemsH = HighCalFruits.map((HighCalFruit) => <li key={HighCalFruit.id}>{HighCalFruit.name}: &nbsp; <b>{HighCalFruit.cal} </b> </li>)
  
    return(<>
            <h1> Fruits </h1> 
            <ul>{listItems}</ul>
            <h2> Low Cal Fruits </h2> 
             <ul>{listItemsL}</ul>
              <h2> High Cal Fruits </h2> 
             <ul>{listItemsH}</ul>
            </>)
}
UserGreeting.proptypes = { 
    isLoggedIn: PropTypes.bool,
    name: PropTypes.string,
}
UserGreeting.defaultProps = { 
    isLoggedIn: false,
    name: "User",
}

export default UserGreeting
