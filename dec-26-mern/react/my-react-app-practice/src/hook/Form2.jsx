import { useEffect, useState } from "react"

export const Form2 = () => {
    const [errors, setErrors] = useState({})
    const [status, setStaus] = useState(false)

    const [book, setBook] = useState({
        'isbn': 0,
        'name': '',
        'publishDate': '',
        'cost': 0
    })

    const submit = (e) => {
        setStaus(true)
        e.preventDefault();
    };
    
    const hide = (e) => {
        setStaus(false)
        e.preventDefault();
    };

    const reset=(e)=>{
        setBook({
            'isbn': 0,
        'name': '',
        'publishDate': '',
        'cost': 0
        })
    }
    
    const showhide = () => {
        setStaus(prevStatus => !prevStatus)
    }
    return (
        <>
                <div className="container">
                    <form onSubmit={submit} className="bg-info p-5 m-5">
                        <h3>Book Page</h3>

                        <div className="form-group">
                            <label>ISBN</label>
                            <input className="form-control" value={book.isbn} onChange={(e) => {
                                console.log("isbn value changed  val is " + e.target.value)
                                console.log("isbn value cis nan  " + isNaN(e.target.value))
                                const val = e.target.value
                                setBook({ ...book, isbn: val })
                                if (Number(val) <= 0)
                                    setErrors({ ...errors, isbn: "isbn is zero or negative" })
                                else if (val.trim() === "")
                                    setErrors({ ...errors, isbn: "isbn is empty" })
                                else
                                    setErrors({ ...errors, isbn: null })

                            }}></input>
                            {errors.isbn && <span className="text-danger">{errors.isbn}</span>}
                        </div>

                        <div className="form-group">
                            <label>Enter Name</label>
                            <input className="form-control" value={book.name} onChange={(e) => {
                                const val = e.target.value
                                setBook({ ...book, name: val })
                                if (val == 0)
                                    setErrors({ ...errors, name: "name is empty" })
                                else if (val.length < 5 || val.length > 20)
                                    setErrors({ ...errors, name: "name must of 5 - 20 characters" })
                                else
                                    setErrors({ ...errors, name: null })
                            }}></input>
                            {errors.name && <span className="text-danger">{errors.name}</span>}
                        </div>
                        <div className="form-group">
                            <label>Enter Cost</label>
                            <input className="form-control" value={book.cost} onChange={(e) => {
                                const val = e.target.value
                                setBook({ ...book, cost: val })
                                if (val == 0)
                                    setErrors({ ...errors, cost: "cost is empty" })
                                else
                                    setErrors({ ...errors, cost: null })
                            }}></input>
                            {errors.cost && <span className="text-danger">{errors.cost}</span>}
                        </div>

                        <div className="form-group">
                            <label>Enter publish date</label>
                            <input type="date" value={book.publishDate} className="form-control"
                                onChange={(e) => {
                                    const val = e.target.value
                                    setBook({ ...book, publishDate: val })
                                    if (!val)
                                        setErrors({ ...errors, publishDate: 'Date, month, and year are required' })
                                    else { setErrors({ ...errors, publishDate: null }) }
                                }}
                            ></input>
                            {errors.publishDate && <span className="text-danger">{errors.publishDate}</span>}
                        </div>

                        <div style={{ 'marginTop': "8pt" }}>
                            <button type="submit" className="btn btn-secondary">Show Record </button>
                            <button type="reset" className="btn btn-secondary" style={{ 'marginLeft': "5pt" }} onClick={reset} >Cancel</button>
                            <button type="button" className="btn btn-secondary" style={{ 'marginLeft': "5pt" }} onClick={hide} >Hide</button>
                            <button type="button" className="btn btn-secondary" style={{ 'marginLeft': "5pt" }} onClick={showhide} >ShowHide</button>

                        </div>
                    </form>

                    <div className="mt-5 p-5 ">
                        {status && JSON.stringify(book)}
                    </div>
                </div>
        </>
    )
}