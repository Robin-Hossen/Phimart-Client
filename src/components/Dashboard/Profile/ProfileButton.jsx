

const ProfileButton = ({isEditing,setIsEditing}) => {
    return (
        <div className="flex justify-center pt-4">
            {isEditing?(
                <div >
                    <button type="button" className="btn btn-primary px-8 " >Save Changes</button>
                    <button type="button" className="btn btn-outline mx-2 "onClick={()=>setIsEditing(false)} >Cancel</button>

                </div>
            ):(
                <button 
                type="button" 
                className="btn btn-primary px-8 " 
                onClick={()=>setIsEditing(true)}
            >
            Edit Profile
            </button>
            )}
            
        </div>
    );
};

export default ProfileButton;