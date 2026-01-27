import React from 'react'

// if we pute the defult value of price="00" then we can't write the || "00" in line 19
function Card({className='', channel, price}){  // we can also put props for take the all the propertis that is use as {...props}
  // console.log("props", props) // to see all the props that is passed from the App.jsx
  console.log(channel)  // if you put props then you can write here props.channel instent of channel
    return (
        <div className={`w-60 flex flex-col rounded-xl bg-green-400 min-h ${className}`}>
      <div>
        <img
          src="https://cdn.vox-cdn.com/thumbor/ZkmdkuJUTLgJh96_FWQ5zweGGxo=/1400x1400/filters:format(jpeg)/cdn.vox-cdn.com/uploads/chorus_asset/file/23084330/bored_ape_nft_accidental_.jpg"
          alt="test"
          className="object-cover object-center rounded-t-xl"
        />
      </div>
      <div className="flex flex-col py-3 px-3 pb-10">
        <div className="flex justify-between ">
          <h1 className="font-bold ">Bored ape nft accidental {channel}</h1>
          <h1>Price :- {price || "00"}</h1> {/*if price value is not pass from the App then it will rite the 00*/}
        </div>
        <div className="flex  justify-between">
          <p>#345</p>
          <p>0.01</p>
        </div>
      </div>
    </div>
    )
}

export default Card