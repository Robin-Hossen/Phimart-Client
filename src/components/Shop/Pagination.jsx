

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
    return (
        <div className="flex justify-center items-center py-4 mb-3">
            {Array.from({ length: totalPages }, (_, index) => (
                <button
                    key={index}
                    className={`btn m-1 ${index + 1 === currentPage ? 'btn-primary text-white' : 'btn-outline btn-secondary bg-secondary text-white'}`}
                    onClick={() => onPageChange(index + 1)}
                >
                    {index + 1}
                </button>
            ))}
        </div>
    );
};

export default Pagination;