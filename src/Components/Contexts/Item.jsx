import { collection ,getDocs} from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";
import { firestore } from "../Firebase/Firebase";

const Context=createContext(null)
export const ItemsContext=()=>useContext(Context)//this is a custum hook
export const ItemsContextProvider=({children})=>{
    const [items,setItems]=useState(null)

    useEffect(()=>{
        const fetchItemsFromFirestore=async()=>{
            try {
                const productsCollection=collection(firestore,'products');
                const productSnapshot=await getDocs(productsCollection)
                const productsList=productSnapshot.docs.map(doc=>({
                    id:doc.id,
                    ...doc.data()

                }))
                setItems(productsList)
                
            } catch (error) {
                console.log(error,'Error fetching product');
                
                
            }
        }
        fetchItemsFromFirestore()
    },[]);

    return (
        <>
        <Context.Provider value={{items,setItems}}>
            {children}
        </Context.Provider>
        </>

    )


}