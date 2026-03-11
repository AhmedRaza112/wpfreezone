from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database.db import get_db
from ..schemas.blog_schema import BlogPostCreate, BlogPostResponse, BlogPostUpdate, ContactMessageCreate, ContactMessageResponse
from ..services.blog_service import BlogService

router = APIRouter(prefix="/api/blog", tags=["blog"])


@router.get("/posts", response_model=list[BlogPostResponse])
def get_all_posts(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get all blog posts with pagination"""
    return BlogService.get_all_posts(db, skip, limit)


@router.get("/posts/{post_id}", response_model=BlogPostResponse)
def get_post(post_id: int, db: Session = Depends(get_db)):
    """Get a specific blog post by ID"""
    post = BlogService.get_post(db, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return post


@router.get("/category/{category}", response_model=list[BlogPostResponse])
def get_posts_by_category(category: str, db: Session = Depends(get_db)):
    """Get blog posts by category"""
    return BlogService.get_posts_by_category(db, category)


@router.post("/posts", response_model=BlogPostResponse)
def create_post(post: BlogPostCreate, db: Session = Depends(get_db)):
    """Create a new blog post"""
    return BlogService.create_post(db, post)


@router.put("/posts/{post_id}", response_model=BlogPostResponse)
def update_post(post_id: int, post_update: BlogPostUpdate, db: Session = Depends(get_db)):
    """Update a blog post"""
    post = BlogService.update_post(db, post_id, post_update)
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return post


@router.delete("/posts/{post_id}")
def delete_post(post_id: int, db: Session = Depends(get_db)):
    """Delete a blog post"""
    post = BlogService.delete_post(db, post_id)
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return {"detail": "Blog post deleted successfully"}


@router.post("/contact", response_model=ContactMessageResponse)
def submit_contact_message(message: ContactMessageCreate, db: Session = Depends(get_db)):
    """Submit a contact message"""
    return BlogService.submit_contact_message(db, message)
