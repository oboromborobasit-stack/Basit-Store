import create from zustand;


export const useProductStore = create((set) => ({
    products: [],
    setProducts: (products) => set({products}),
    createProduct: async (newProduct) => {
        if (!newProduct.name || !newProduct.price || !newProduct.image) {
            return{success: false, message : "Please fill in all Field"}
        }
        const res = await fetch ("http://localhost:5000/products")
    }
}))

const [state,setState] = useState([])