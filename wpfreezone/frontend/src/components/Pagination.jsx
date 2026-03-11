export default function Pagination({ currentPage, totalPages, onPageChange }) {
    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            margin: "32px 0"
        }}>
            <button 
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                style={{
                    padding: "8px 12px",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    background: currentPage === 1 ? "#f8fafc" : "white",
                    cursor: currentPage === 1 ? "not-allowed" : "pointer",
                    opacity: currentPage === 1 ? 0.5 : 1
                }}
            >
                ← Previous
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    style={{
                        padding: "8px 12px",
                        border: "1px solid #e2e8f0",
                        borderRadius: "6px",
                        background: page === currentPage ? "#2563eb" : "white",
                        color: page === currentPage ? "white" : "#0f172a",
                        cursor: "pointer",
                        fontWeight: page === currentPage ? "bold" : "normal"
                    }}
                >
                    {page}
                </button>
            ))}
            
            <button 
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                style={{
                    padding: "8px 12px",
                    border: "1px solid #e2e8f0",
                    borderRadius: "6px",
                    background: currentPage === totalPages ? "#f8fafc" : "white",
                    cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                    opacity: currentPage === totalPages ? 0.5 : 1
                }}
            >
                Next →
            </button>
        </div>
    );
}
