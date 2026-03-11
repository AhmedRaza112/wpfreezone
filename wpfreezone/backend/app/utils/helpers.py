# Utility helper functions for the application

def truncate_text(text: str, length: int = 100) -> str:
    """Truncate text to a specified length"""
    if len(text) > length:
        return text[:length] + "..."
    return text


def format_file_size(bytes_size: int) -> str:
    """Convert bytes to human-readable file size"""
    for unit in ['B', 'KB', 'MB', 'GB']:
        if bytes_size < 1024.0:
            return f"{bytes_size:.1f} {unit}"
        bytes_size /= 1024.0
    return f"{bytes_size:.1f} TB"


def validate_rating(rating: float) -> bool:
    """Validate rating is between 0 and 5"""
    return 0 <= rating <= 5
