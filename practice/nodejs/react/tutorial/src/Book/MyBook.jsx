import { bookdata } from './data/bookdata'

function MyBook(props) {
    return (
        <div className="conianer bg-success text-info p-5 m-5 w-50">
            <h2>My Book</h2>
            <p>Country is {props.country}</p>
            <p>Publication is {props.publication}</p>

            {
                bookdata.map((book) =>
                    <p>{book.isbn}- {book.author}-- {book.cost}</p>
                )
            }
            <table className='table table-bordered table-striped bg-light text-dark'>
                <tr>
                    <th>
                        ISBN</th>
                    <th>
                        Author</th>
                    <th>
                        Cost
                    </th>
                </tr>
                {
                    bookdata.map((book) =>
                        <tr>
                            <td>{book.isbn}</td>
                            <td>{book.author}</td>
                            <td>{book.cost}</td>
                        </tr>
                    )
                }
            </table>
        </div>
    )
}
export default MyBook;
