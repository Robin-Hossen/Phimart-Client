

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
    return (
        <div className="flex flex-wrap justify-center items-center gap-2 py-4 mb-3">
            {Array.from({ length: totalPages }, (_, index) => (
                <button
                    key={index}
                    onClick={() => onPageChange(index + 1)}
                    className={`btn ${index + 1 === currentPage ? 'btn-primary text-white' : 'btn-outline btn-secondary bg-secondary text-white'}`}
                    
                >
                    {index + 1}
                </button>
            ))}
        </div>
    );
};

export default Pagination;
