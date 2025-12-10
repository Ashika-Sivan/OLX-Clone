
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth"
import { GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { collection, getFirestore ,getDocs } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA7YEELn-98vmFcQ4lxQVJcNfKxxfWPyJo",
  authDomain: "olx-clone-d2064.firebaseapp.com",
  projectId: "olx-clone-d2064",
  storageBucket: "olx-clone-d2064.firebasestorage.app",
  messagingSenderId: "453068877454",
  appId: "1:453068877454:web:428734bf8e53f8e30ba3df",
  measurementId: "G-7D3BLG6JD2"
};




const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth(app)
const provider=new GoogleAuthProvider();
const storage = getStorage(app);
const firestore = getFirestore(app);






const fetchFromFireStore=async()=>{
    try {
        const productsCollection=collection(firestore,'products')
        const productSnapshot=await getDocs(productsCollection)
        const productList=productSnapshot.docs.map(doc=>({
            id:doc.id,
            ...doc.data()
        }))
        console.log('fetched products from firestore',productList);
        return productList
        
        
    } catch (error) {
        console.error('Error fetching product from firestore',error);
        return []
        
        
    }
}

export{
    auth,
    provider,
    storage,
    firestore,
    fetchFromFireStore
}






