function LocationApi() {
  return (
    <div style={{ width: '1920px', height: '450px', margin: "150px auto", display: "flex", alignItems: "center", justifyContent: "center"}}>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59206.944621074175!2d72.27117023031552!3d40.75985910750678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38bced00722d162f%3A0x8352548e87dbb62a!2sIlmlar%20Dunyosi%20ta&#39;lim%20markazi!5e0!3m2!1sru!2s!4v1700000000000"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      > </iframe>
    </div>
  );
}

export default LocationApi;