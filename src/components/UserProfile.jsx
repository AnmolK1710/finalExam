import PropTypes from 'prop-types';

const UserProfile = ({ name, profilePicture, bio }) => (
  <div className="border p-4 rounded-lg shadow-md max-w-xs mx-auto">
    <img 
      src={profilePicture} 
      alt={name} 
      className="w-24 h-24 rounded-full mx-auto mb-3"
    />
    <h2 className="text-xl font-bold text-center">{name}</h2>
    <p className="text-gray-600 mt-2 text-center">{bio}</p>
  </div>
);

UserProfile.propTypes = {
  name: PropTypes.string.isRequired,
  profilePicture: PropTypes.string.isRequired,
  bio: PropTypes.string.isRequired,
};

export default UserProfile;