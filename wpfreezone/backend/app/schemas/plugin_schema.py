from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class PluginBase(BaseModel):
    name: str
    icon: str
    version: str
    rating: float
    category: str
    size: str
    downloads: str
    description: Optional[str] = None


class PluginCreate(PluginBase):
    pass


class PluginUpdate(BaseModel):
    name: Optional[str] = None
    rating: Optional[float] = None
    version: Optional[str] = None
    description: Optional[str] = None


class PluginResponse(PluginBase):
    id: int
    updated: datetime

    class Config:
        from_attributes = True
