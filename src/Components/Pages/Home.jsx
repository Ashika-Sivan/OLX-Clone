
import React, { useEffect, useReducer, useState, useContext } from 'react';
import Navbar from '../Navbar/Navbar';
import Login from '../Modal/Login';
import Sell from '../Modal/Sell';
import Card from '../Card/Card';
import { ItemsContext } from '../Contexts/Item'
import { fetchFromFireStore, firestore } from '../Firebase/Firebase';
import { doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { AuthContext } from '../Contexts/Authi';



const initialState = { items: [] };
const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_ITEMS':
      return { ...state, items: action.payload };
    case 'DELETE_ITEM':
      return { ...state, items: state.items.filter(item => item.id !== action.payload) };
    case 'UPDATE_ITEM':
      return { ...state, items: state.items.map(item => item.id === action.payload.id ? action.payload : item) };
    default:
      return state;
  }
};

function Home() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [openModal, setModal] = useState(false);
  const [openModalSell, setModalSell] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const auth = useContext(AuthContext);

  useEffect(() => {
    const getItems = async () => {
      const datas = await fetchFromFireStore();
      dispatch({ type: 'SET_ITEMS', payload: datas });
    };
    getItems();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteDoc(doc(firestore, 'products', id));
      dispatch({ type: 'DELETE_ITEM', payload: id });
    }
  };

  const handleEdit = (item) => {
    setEditItem(item); // Set the item to edit
    console.log('Edit item', item);
    setModalSell(true); // Open the Sell modal for editing
  };

  const toggleModalSell = () => {
    setModalSell(!openModalSell);
    if (!openModalSell) setEditItem(null); // Reset editItem when closing without saving
  };
  const toggleModal = () => setModal(!openModal);

  const itemsCont = ItemsContext();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell} />
      <Login toggleModal={toggleModal} status={openModal} />
      <Sell
        setItems={(items) => dispatch({ type: 'SET_ITEMS', payload: items })}
        toggleModalSell={toggleModalSell}
        status={openModalSell}
        editItem={editItem} // Pass editItem state instead of ref-based lookup
        onUpdate={async (updatedItem) => {
          await updateDoc(doc(firestore, 'Products', updatedItem.id), updatedItem);
          dispatch({ type: 'UPDATE_ITEM', payload: updatedItem });
        }}
      />
      <div className="pt-24">
        <Card items={state.items} onDelete={handleDelete} onEdit={handleEdit} currentUserId={auth?.user?.uid} />
      </div>
      
    </div>
  );
}

export default Home;



































// import React, { useEffect, useState ,useMemo, useReducer} from 'react'
// import Navbar from '../Navbar/Navbar'
// import Login from '../Modal/Login'
// import Sell from '../Modal/Sell'
// import Card from '../Card/Card'
// import { ItemsContext } from '../Contexts/Item'
// import { fetchFromFireStore, firestore } from '../Firebase/Firebase'
// import { deleteDoc } from 'firebase/firestore/lite'
// const initialState={items:[]}
// function reducer(state,action){
//   switch(action.type){
//     case 'SET_ITEMS':
//       return {...state,items:action.payload}
//     case 'DELETE_ITEM':
//       return {...state,items:state.items.filter(item=>item.id!==action.payload)}
//     case 'UPDATE_ITEM':
//       return {...state,items:state.items.map(item=>item.id===action.payload.id?action.payload:item)}
//     default:
//       return state;
//   }
// }


// const Home = () => {
 
//     const [state,dispatch]=useReducer(reducer,initialState)
//     const [editItems,setEditItems]=useState(null)
//     const [openModal,setModal]=useState(false)
//     const [openModalSell,setModalSell]=useState(false)
//     const toggleModal=()=>{setModal(!openModal)} 
//     const toggleModalSell=()=>{setModalSell(!openModalSell)}
//     const itemsCtx=ItemsContext();//value in a context



//     useEffect(()=>{
//       const getItems=async()=>{
//         const datas=await fetchFromFireStore()
//         itemsCtx?.setItems(datas);//itemsCtx ?.setItems is  setItems is the setItems provided by the  context
//                                   //here data is considered as the data fetched from fire store
//       }
//       getItems()
//     },[])

    
//     useEffect(()=>{
//       console.log('updated items',itemsCtx.items);
      
//     },[itemsCtx.items])

//     const handleDelete=async(id)=>{
//       if(window.confirm('Are you sure you want to delete this product?')){
//         await deleteDoc(doc(firestore,'Products',id))
//         dispatch({type:'DELETE_ITEM',payload:id})
//       }
//     }

//     const handleEdit=async(item)=>{
//       setEditItems(item);
//       console.log('edit item',item);
//       setModalSell(true)
      
//     }


    


//   return (
//     <div>
//      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell}/>
//      <Login toggleModal={toggleModal} status={openModal}/>
//      <Sell  setItems={itemsCtx.setItems}toggleModalSell={toggleModalSell} status={openModalSell}/>
//      <Card items={(itemsCtx).items||[]}/>
    
//     </div>
//   )
// }

// export default Home
