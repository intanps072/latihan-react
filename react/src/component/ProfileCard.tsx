type ProfileCard = {
    nama : string;
    alamat : string;
    hobi : string;
}

const ProfileCard = () => {
    const nama = "Intan Permatasari";
    const alamat = "Karangsari";
    const hobi = "Nonton Film";

    return (
        <div className="card">
            <p>Nama : {nama} </p>
            <p>Alamat : {alamat} </p>
            <p>Hobby : {hobi} </p>
        </div>
)
};

export default ProfileCard;

