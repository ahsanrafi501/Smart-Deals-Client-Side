import React, { use, useRef } from "react";
import { useLoaderData } from "react-router";
import { AuthContext } from "../../Context/authContext";

const ProductDetails = () => {
  const {_id: productId} = useLoaderData();
  const {user} = use(AuthContext)
  const productBidRef = useRef(null);

  const handleBidModalRef = () => {
    productBidRef.current.showModal();
  };

  const handleBidForm = e => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const bid = e.target.bid.value;
    // console.log(name, email, _id, bid)

    const newBid = {
      product: productId,
      buyer_name: name,
      buyer_email: email,
      bid_price: bid,
      status:"pending"
    }

    
    fetch('http://localhost:3000/bids',{
      method:"POST",
      headers:{
        'content-type': 'application/json'
      },
      body: JSON.stringify(newBid)
    })
    .then(res => res.json())
    .then(data => {
      console.log("after placing bid", data)
    })
  }
  return (
    <div>
      <button onClick={handleBidModalRef} className="btn btn-primary">
        Click Here to bid
      </button>
      <dialog
        ref={productBidRef}
        className="modal modal-bottom sm:modal-middle"
      >
        <div className="modal-box">
          <h3 className="font-bold text-lg">Give seller the best price!</h3>
          <p className="py-4">Offer something seller can't resist</p>
          <form onSubmit={handleBidForm}>
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <input type="text" name="name" className="input" defaultValue={user.displayName} readOnly />
              <label className="label">Email</label>
              <input type="email" name="email" className="input" defaultValue={user.email} />
              <label className="label">Bid</label>
              <input type="text" name="bid" className="input" required />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Submit Bid</button>
            </fieldset>
          </form>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ProductDetails;
