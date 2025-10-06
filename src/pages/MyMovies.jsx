import React, { useState } from 'react'
import { Button, Modal, Table } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { deleteMoviess, getAllMovies } from '../redux/movieSlice';

function MyMovies() {
    const [mvId, setMvid] = useState();
    const dispatch = useDispatch();
      const [condlt, setCondlt] = useState(false);
      const user = useSelector((state) => state.users.data);
      const movies = useSelector((state) => state.movies.data);
     const mvis = movies.filter((m) => m.username === user.username) || [];
      const handlecondltClose = () => setCondlt(false);
      const handlecondltShow = (data) => {
        const mv = movies.find((m) => m.id === data.id);
        console.log("mvrv", mv.username);
        console.log("uvrv", user.username);
        // if (mv.username !== user.username && user.role !== "admin")  {
        //   return toast.error("you cant delete this movie");
        // }
        setCondlt(true);
        setMvid(data.id)
      };
        const deleteMovies = () => {
          // const mv = movies.find((m) => m.id === mvId);
          // console.log("mvrv", mv.username);
          // console.log("uvrv", user.username);
          // if (mv.username !== user.username) {
          //   return toast.error("you cant delete this movie");
          // }
          dispatch(deleteMoviess(mvId));
          
          handlecondltClose()
          // const bookIndex = books.findIndex((res) => res.id === bookId);
      
          // if (bookIndex !== -1) {
          //   books.splice(bookIndex, 1);
          //   localStorage.setItem("books", JSON.stringify(books));
      
          // }
        };
  return (
    <div>
        <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>movie Name</th>
            <th>movie image</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {mvis && mvis.length > 0 ? (
            mvis.map((pr, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>
                  <td>{pr.name}</td>
                </td>

                <img src={pr.imageLink} alt="" />
                <td>
                  <Link to={`/editmovie/${pr.id}`}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      class="bi bi-pencil"
                      viewBox="0 0 16 16"
                    >
                      <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325" />
                    </svg>
                  </Link>
                </td>
                <td>
                  <Link>
                    <svg
                      onClick={() => handlecondltShow(pr)}
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      class="bi bi-trash3"
                      viewBox="0 0 16 16"
                    >
                      <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
                    </svg>
                  </Link>
                  
                </td>
               
              </tr>
              
            ))
          ) : (
            <p>No data available</p>
          )}
        </tbody>
      </Table>
      <Modal
                    className="modal-color"
                    show={condlt}
                    onHide={handlecondltClose}
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>Delete this movie</Modal.Title>
                    </Modal.Header>

                    <Modal.Footer>
                      <Button
                        variant="secondary"
                        onClick={ deleteMovies}
                      >
                        yes
                      </Button>
                      <Button variant="primary" onClick={handlecondltClose}>
                        no
                      </Button>
                    </Modal.Footer>
                  </Modal>
    </div>
  )
}

export default MyMovies