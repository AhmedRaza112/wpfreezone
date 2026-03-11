from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class ThemeBase(BaseModel):
    name: str
    preview: str
    version: str
    rating: float
    category: str
    size: str
    description: Optional[str] = None


class ThemeCreate(ThemeBase):
    pass


class ThemeUpdate(BaseModel):
    name: Optional[str] = None
    rating: Optional[float] = None
    version: Optional[str] = None
    description: Optional[str] = None


class ThemeResponse(ThemeBase):
    id: int

    class Config:
        from_attributes = True
