from sqlalchemy.orm import Session
from ..database.models import BlogPost, ContactMessage
from ..schemas.blog_schema import BlogPostCreate, BlogPostUpdate, ContactMessageCreate


class BlogService:
    @staticmethod
    def create_post(db: Session, post: BlogPostCreate):
        db_post = BlogPost(**post.dict())
        db.add(db_post)
        db.commit()
        db.refresh(db_post)
        return db_post

    @staticmethod
    def get_post(db: Session, post_id: int):
        return db.query(BlogPost).filter(BlogPost.id == post_id).first()

    @staticmethod
    def get_all_posts(db: Session, skip: int = 0, limit: int = 100):
        return db.query(BlogPost).order_by(BlogPost.date.desc()).offset(skip).limit(limit).all()

    @staticmethod
    def get_posts_by_category(db: Session, category: str):
        return db.query(BlogPost).filter(BlogPost.category == category).order_by(BlogPost.date.desc()).all()

    @staticmethod
    def update_post(db: Session, post_id: int, post_update: BlogPostUpdate):
        db_post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
        if db_post:
            update_data = post_update.dict(exclude_unset=True)
            for key, value in update_data.items():
                setattr(db_post, key, value)
            db.commit()
            db.refresh(db_post)
        return db_post

    @staticmethod
    def delete_post(db: Session, post_id: int):
        db_post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
        if db_post:
            db.delete(db_post)
            db.commit()
        return db_post

    @staticmethod
    def submit_contact_message(db: Session, message: ContactMessageCreate):
        db_message = ContactMessage(**message.dict())
        db.add(db_message)
        db.commit()
        db.refresh(db_message)
        return db_message
