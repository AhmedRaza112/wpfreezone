from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from sqlalchemy.sql import func
from .db import Base


class Plugin(Base):
    __tablename__ = "plugins"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    icon = Column(String)
    version = Column(String)
    rating = Column(Float, default=0.0)
    category = Column(String, index=True)
    size = Column(String)
    updated = Column(DateTime, default=func.now())
    downloads = Column(String)
    description = Column(Text)
    created_at = Column(DateTime, default=func.now())


class Theme(Base):
    __tablename__ = "themes"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    preview = Column(String)
    version = Column(String)
    rating = Column(Float, default=0.0)
    category = Column(String, index=True)
    size = Column(String)
    description = Column(Text)
    created_at = Column(DateTime, default=func.now())


class BlogPost(Base):
    __tablename__ = "blog_posts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, unique=True, index=True)
    excerpt = Column(String)
    category = Column(String, index=True)
    date = Column(DateTime, default=func.now())
    read_time = Column(String)
    image = Column(String)
    content = Column(Text)
    created_at = Column(DateTime, default=func.now())


class ContactMessage(Base):
    __tablename__ = "contact_messages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, index=True)
    message = Column(Text)
    created_at = Column(DateTime, default=func.now())


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Integer, default=1)
    created_at = Column(DateTime, default=func.now())
