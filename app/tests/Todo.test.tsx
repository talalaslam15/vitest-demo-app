import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import TodoApp from "../components/Todo";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom";

describe("TodoApp", () => {
  it("should add a new todo", () => {
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const button = screen.getByTestId("add-button");

    fireEvent.change(input, { target: { value: "Test Todo" } });
    fireEvent.click(button);

    expect(screen.getByText("Test Todo")).toBeInTheDocument();
  });

  it("should toggle todo completion", () => {
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const button = screen.getByTestId("add-button");

    fireEvent.change(input, { target: { value: "Test Todo" } });
    fireEvent.click(button);

    const todo = screen.getByText("Test Todo");
    fireEvent.click(todo);

    expect(todo).toHaveStyle("text-decoration: line-through");
    fireEvent.click(todo);
    expect(todo).toHaveStyle("text-decoration: none");
  });

  it("should delete a todo", () => {
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const button = screen.getByTestId("add-button");

    fireEvent.change(input, { target: { value: "Test Todo" } });
    fireEvent.click(button);

    const deleteButton = screen.getByText("Delete");
    fireEvent.click(deleteButton);

    expect(screen.queryByText("Test Todo")).not.toBeInTheDocument();
  });

  it("should not add an empty todo", () => {
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const button = screen.getByTestId("add-button");
    const initialTodos = screen.queryAllByRole("listitem").length;

    fireEvent.change(input, { target: { value: "" } });
    fireEvent.click(button);

    const finalTodos = screen.queryAllByRole("listitem").length;
    expect(finalTodos).toBe(initialTodos);
  });

  it("should clear input after adding a todo", () => {
    render(<TodoApp />);

    const input = screen.getByTestId("todo-input");
    const button = screen.getByTestId("add-button");

    fireEvent.change(input, { target: { value: "Test Todo" } });
    fireEvent.click(button);

    expect(input).toHaveValue("");
  });
});
it("should add a new todo and mark it as completed", () => {
  render(<TodoApp />);

  const input = screen.getByTestId("todo-input");
  const button = screen.getByTestId("add-button");

  fireEvent.change(input, { target: { value: "Test Todo" } });
  fireEvent.click(button);

  const todo = screen.getByText("Test Todo");
  fireEvent.click(todo);

  expect(todo).toHaveStyle("text-decoration: line-through");
});

it("should delete a todo", () => {
  render(<TodoApp />);

  const input = screen.getByTestId("todo-input");
  const button = screen.getByTestId("add-button");

  fireEvent.change(input, { target: { value: "Test Todo" } });
  fireEvent.change(input, { target: { value: "Test Todo 2" } });
  fireEvent.click(button);

  const deleteButton = screen.getByText("Delete");
  fireEvent.click(deleteButton);

  expect(screen.queryByText("Test Todo")).not.toBeInTheDocument();
});
