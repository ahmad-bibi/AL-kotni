<?php

namespace App\Core;

use JsonSerializable;

abstract class Resource implements JsonSerializable
{
    public function jsonSerialize(): mixed
    {
        return $this->toArray();
    }

    abstract public function toArray(): array;
}