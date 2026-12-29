const studentDetails =(studentData) => {
return(
 
    <>
    <div>
      <div className="border rounded p">
        <div className="font-bold"></div>
         <p>
            <span className="font-bold">NAME:</span>
            <span>{studentData.Name}</span>
         </p>
         <p>
            <span className="font-bold">AGE:</span>
            <span>{studentData.Age}</span>
         </p>
        
    </div>
    </div>
    </>
 
);

};

  export default studentDetails;