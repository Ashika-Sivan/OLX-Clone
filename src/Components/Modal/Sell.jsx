import { ModalBody, Modal } from "flowbite-react"
import Input from "../Input/Input"
import { userAuth } from "../Contexts/Authi"
import { useState } from "react"
import { addDoc, collection } from "firebase/firestore"
import { fetchFromFireStore, firestore } from "../Firebase/Firebase"
import fileUpload from '../../assets/fileUpload.svg'
import loading from '../../assets/loading.gif'
import close from '../../assets/close.svg'

const Sell = (props) => {
    
    const { toggleModalSell, status, setItems } = props
    const [errors,setErrors]=useState({})
    const [title, setTitle] = useState('')
    const [category, setCategory] = useState('')
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('')
    const [image, setImage] = useState(null)
    const [submitting, setSubmitting] = useState(false)

    const auth = userAuth()

    const handleImageUpload = (event) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0]
            
            console.log('File selected:', {
                name: file.name,
                size: file.size,
                type: file.type
            });

            if (file.size > 500 * 1024) {
                alert('Image size should be less than 500KB. Please choose a smaller image.')
                return
            }

            if (!file.type.startsWith('image/')) {
                alert('Please select a valid image file')
                return
            }

            setImage(file)
            console.log('Image set successfully');
        }
    }

    const validateForm=()=>{
        const newErrors={}
        if(!title.trim()){
            newErrors.title='Title is Required'
        }else if(title.trim().length<3){
            newErrors.title='Title must contain atleast 3 characters'
        }

         if (!category.trim()) {
             newErrors.category = "Category is required";
         }


        if(!price.trim()){
            newErrors.price='Price is Required'
        }else if(isNaN(price)||Number(price)<0){
            newErrors.price='Price must be valid number greater than 0'
        }

          if (!description.trim()) {
             newErrors.description = "Description is required";
        } else if (description.trim().length < 10) {
             newErrors.description = "Description must be at least 10 characters";
        }
        if (!image) {
            newErrors.image = "Image is required";
        }
          setErrors(newErrors);
        return Object.keys(newErrors).length === 0;



    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        // Check authentication
        if (!auth?.user) {
            console.log('User not authenticated');
            alert('Please login to continue')
            return
        }

        if(!validateForm()){
            return;
        }
        // console.log('User authenticated:', auth.user.uid);

        setSubmitting(true)

        try {
            const trimmedTitle = title.trim()
            const trimmedCategory = category.trim()
            const trimmedPrice = price.trim()
            const trimmedDescription = description.trim()

            console.log('Form values:', {
                title: trimmedTitle,
                category: trimmedCategory,
                price: trimmedPrice,
                description: trimmedDescription,
                hasImage: !!image
            });

            if (!trimmedTitle || !trimmedCategory || !trimmedPrice || !trimmedDescription) {
                // console.log('Validation failed: Missing fields');
                alert('All fields are required');
                setSubmitting(false)
                return
            }

            if (!image) {
                // console.log('Validation failed: No image selected');/
                alert('Please select an image');
                setSubmitting(false)
                return
            }

            // Convert image to data URL
            console.log('Converting image to data URL...');
            const readImageAsDataUrl = (file) => {
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                        // console.log('Image conversion complete. Data URL length:', reader.result.length);
                        resolve(reader.result)
                    }
                    reader.onerror = (error) => {
                        console.error('FileReader error:', error);
                        reject(error)
                    }
                    reader.readAsDataURL(file)
                })
            }

            let imageUrl = '';
            try {
                imageUrl = await readImageAsDataUrl(image)
                console.log('Image URL created successfully, length:', imageUrl.length);
            } catch (error) {
                console.error('Failed to read image:', error);
                alert('Failed to read image. Please try a different image.')
                setSubmitting(false)
                return;
            }

            const productData = {
                title: trimmedTitle,
                category: trimmedCategory,
                price: trimmedPrice,
                description: trimmedDescription,
                imageUrl: imageUrl,
                userId: auth.user.uid,
                userName: auth.user.displayName || 'Anonymous',
                createdAt: new Date().toISOString()
            }

            // console.log('Product data prepared:', {
            //     ...productData,
            //     imageUrl: `[${imageUrl.length} characters]` 
            // });
            console.log('Saving to Firestore...');
            const docRef = await addDoc(collection(firestore, 'products'), productData)
            console.log('Document saved successfully with ID:', docRef.id);

            // Reset form
            // console.log('Resetting form...');
            setTitle('')
            setCategory('')
            setPrice('')
            setDescription('')
            setImage(null)

            // Refresh items list
            console.log('Fetching updated items...');
            const data = await fetchFromFireStore()
            console.log('Items fetched:', data.length);
            setItems(data)

            // Close modal
            toggleModalSell();
            alert('Item added successfully!');
            console.log('=== FORM SUBMISSION COMPLETED ===');

        } catch (error) {
            console.error('=== ERROR DURING SUBMISSION ===');
            console.error('Error details:', error);
            console.error('Error message:', error.message);
            console.error('Error code:', error.code);
            alert('Failed to add item: ' + error.message)
        } finally {
            setSubmitting(false)
            console.log('Submitting state set to false');
        }
    }

    return (
        <div>
            <Modal
                theme={{
                    "content": {
                        "base": "relative w-full p-4 md:h-auto",
                        "inner": "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700"
                    },
                }}
                onClick={toggleModalSell}
                show={status}
                className="bg-black"
                position={'center'}
                size="md"
                popup={true}
            >
                <ModalBody className="bg-white h-96 p-0 rounded-md" onClick={(event) => event.stopPropagation()}>
                    <img
                        onClick={() => {
                            toggleModalSell();
                            setImage(null);
                        }}
                        className="w-6 absolute z-10 top-6 right-8 cursor-pointer"
                        src={close}
                        alt=""
                    />
                    <div className="p-6 pl-8 pr-8 pb-8">
                        <p className="font-bold text-lg mb-3">Sell Item</p>

                        <form onSubmit={handleSubmit}>
                              <Input setInput={setTitle} placeholder="Title" />
                                {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

                            <Input setInput={setCategory} placeholder="Category" />
                                {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}

                            <Input setInput={setPrice} placeholder="Price" />
                                {errors.price && <p className="text-red-500 text-sm">{errors.price}</p>}

                            <Input setInput={setDescription} placeholder="Description" />
                                {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}


                            <div className="pt-2 w-full relative">
                                {image ? (
                                    <div className="relative h-40 sm:h-60 w-full flex justify-center border-2 border-black border-solid rounded-md overflow-hidden">
                                        <img className="object-contain" src={URL.createObjectURL(image)} alt="Preview" />
                                    </div>
                                ) : (
                                    <div className="relative h-40 sm:h-60 w-full border-2 border-black border-solid rounded-md">
                                        <input
                                            onChange={handleImageUpload}
                                            type="file"
                                            accept="image/*"
                                            className="absolute inset-0 h-full w-full opacity-0 cursor-pointer z-30"
                                        />
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                                            <img className="w-12" src={fileUpload} alt="" />
                                            <p className="text-sm pt-2">Click to upload images</p>
                                            <p className="text-sm">SVG, PNG, JPG (Max 500KB)</p>
                                        </div>
                                    </div>
                                )}
                                {errors.image && <p className="text-red-500 text-sm">{errors.image}</p>}
                            </div>

                            {submitting ? (
                                <div className="w-full flex h-14 justify-center pt-4 pb-2">
                                    <img className='w-32 object-cover' src={loading} alt="" />
                                </div>
                            ) : (
                                <div className="w-full pt-2">
                                    <button
                                        className="w-full p-3 rounded-lg text-white"
                                        style={{ background: '#002f34' }}
                                        type="submit"
                                    >
                                        Sell Item
                                    </button>
                                </div>
                            )}
                        </form>
                    </div>
                </ModalBody>
            </Modal>
        </div>
    )
}

export default Sell