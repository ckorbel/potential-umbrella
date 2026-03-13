package db

import (
	"context"
	"fmt"

	"github.com/jackc/pgx/v5/pgxpool"
)

type User struct {
	ID           string
	Name         string
	Email        string
	PasswordHash string
}

func CreateUser(ctx context.Context, pool *pgxpool.Pool, name, email, passwordHash string) (*User, error) {
	row := pool.QueryRow(ctx,
		`INSERT INTO users (name, email, password_hash)
		 VALUES ($1, $2, $3)
		 RETURNING id, name, email, password_hash`,
		name, email, passwordHash,
	)
	var u User
	if err := row.Scan(&u.ID, &u.Name, &u.Email, &u.PasswordHash); err != nil {
		return nil, fmt.Errorf("createUser: %w", err)
	}
	return &u, nil
}

func GetUserByEmail(ctx context.Context, pool *pgxpool.Pool, email string) (*User, error) {
	row := pool.QueryRow(ctx,
		`SELECT id, name, email, password_hash FROM users WHERE email = $1`,
		email,
	)
	var u User
	if err := row.Scan(&u.ID, &u.Name, &u.Email, &u.PasswordHash); err != nil {
		return nil, fmt.Errorf("getUserByEmail: %w", err)
	}
	return &u, nil
}
