from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class BlogPostBase(BaseModel):
    title: str
    excerpt: str
    category: str
    read_time: str
    image: Optional[str] = None
    content: Optional[str] = None


class BlogPostCreate(BlogPostBase):
    pass


class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    excerpt: Optional[str] = None
    category: Optional[str] = None
    content: Optional[str] = None


class BlogPostResponse(BlogPostBase):
    id: int
    date: datetime

    class Config:
        from_attributes = True


class ContactMessageCreate(BaseModel):
    name: str
    email: str
    message: str


class ContactMessageResponse(ContactMessageCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
