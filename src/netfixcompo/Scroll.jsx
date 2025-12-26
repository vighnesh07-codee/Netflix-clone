import React, { useRef } from 'react'

const Scroll = () => {
  const rowRef = useRef(null)

   const cart = [


     { id:1, URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABbiRdMTrAJVrZa_1vFJiDzWVDso7BGvQ3P1VZX83gR_xHPQLNl7RELRsAb4t3NT7iAZj0m48c80img-ou6WrM9rw1rNrZjsIniCKx_xsEKn3_EzEO6T1mQHqtc8RqTLFzKb4.webp?r=50e"},
     {id:2 , URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABT0fLZJkt0Nw_HkpQYXbSw2FinwBRZGETddB7J-POVEapuHhM6urbq5t7eC2lBRzjiciLa01ik5xvQRmIoq2-oEhH3xQKLZEJnEYbZgziqOEscsrGhr6zXN2BzyhPmHCVlNg.webp?r=5d8"},
     {id:3, URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABTJf3e14TtZ2Z3216UaphDq5nf1SaFyC-0R59wDCSyGdNROqYPTHg8g8SU0kbcn61BMumEkghBN8r11S6_bhQvNJ4oQD4oECM-M.webp?r=e5d"},
     {id:4,URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABbR5ns1MvIxFjjwoZkiXVak05rBMNKYnUGhFNzWTpsJwy5BMoKMYSKqBC8hrInC1ce_RKSx4RlCrtr9q0M7912AwblztoKxkZgc.webp?r=ade"},
     {id:5,URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABTELBclTkAkJgPaHohb86tSczXpMkZ5Xm0gaL2SgOH9fV5qJEBJsRVyWJgxYba7AnGM4u-MWP3HXAh8lA_H5IZS24mvCNyq65YI.webp?r=24f"},
     {id:6,URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABeCCglLBrw6BajbQyAT0g08g88dk_z2qTbyI1Y9WfinR4rX-udHODVOR5e_XvOu4hpi1TzZs4NJnERhCyHkprPNWdMFfI4zBQtmF3xq6cMrVC_JoV4HU78XwY2lWKOp2qoNs.webp?r=b7b"},
     {id:7,URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABQFmi2qrQTOShMevIIgOcMdy2h-nqU5swZHnjzJZJbnfTO_oJnzTZp4B8KKOEPMq0DzI2z5-XE4bjchCAQYlPvWR1jBzggTo3sM.webp?r=960"},
     {id:8,URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABXkEYAJ3HkNVF6fUEMKnPf7aEl2G-N-4PUH0ckDltpVVIRn2bjj86nJexAQRGPyru-B1o0mw-X_YtBmMysSbbg7q0wSZqjQgJS7D4EYBaY7lhc3Kf4Rz6ST2zQVdIybAGWuL.webp?r=d59"},
     {id:9,URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABVxxeVKNwzMX14jcTjOsFMR3XzaaEqJc_SAtHCokNcCK52_AtELDr4bKjQ9TIhQ56XYfYi-oJCgsJCO63FqjHhhgFaaWQ1djq46t8z9bmN-LPEsTW3Z3tESFLCWOti-iC2VT.webp?r=77e"},
     {id:10,URL:"https://occ-0-8974-2186.1.nflxso.net/dnm/api/v6/mAcAr9TxZIVbINe88xb3Teg5_OA/AAAABS1-2PXWzkjwgPditAojbfpVT3xfybwleWd5ZxLItIBvbRc9DqjcOB17otGJEWjNmdkdyyEOfqgU-W0fRrPxopHZWrwzQzWwD96ljYztKpxkPLf511UgkGlXitG6pSQOeoKX.webp?r=559"}
     
    ]

  const slideRight = () => {
    rowRef.current.scrollBy({ left: 400, behavior: 'smooth' })
  }

  const slideLeft = () => {
    rowRef.current.scrollBy({ left: -400, behavior: 'smooth' })
  }

  return (
    <>
    <div className='text-white text-2xl font-bold pt-10 pl-10'>
      Trending Now
    </div>
    <div className="relative bg-black py-6">
      {/* Left Button */}
      <button
        onClick={slideLeft}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-black/60 text-white px-3 py-2 rounded-full"
      >
        ‹
      </button>

      {/* Scroll Container */}
      <div
        ref={rowRef}
        className="overflow-x-auto scrollbar-hide scroll-smooth"
      >
        <div className="flex gap-4 px-10">
          {cart.map(item => (
            <div
              key={item.id}
              className="min-w-[180px] h-[260px] rounded-lg overflow-hidden transition-transform duration-300 hover:scale-110"
            >
              <img
                src={item.URL}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right Button */}
      <button
        onClick={slideRight}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-black/60 text-white px-3 py-2 rounded-full"
      >
        ›
      </button>
    </div>
    </>
  )
}

export default Scroll
