import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tooltip,
  TablePagination,
} from "@mui/material";
import { styled } from "@mui/system";
import { format } from "date-fns";
import { AiOutlineLike } from "react-icons/ai";
import { BiDislike } from "react-icons/bi";

const StyledTableHead = styled(TableHead)({});

const renderCellContent = (
  content,
  truncate,
  wordsToShow,
  isTimeField,
  isLikeDislike
) => {
  if (!truncate) {
    if (isLikeDislike) {
      return content ? (
        <AiOutlineLike fontSize={"16px"} color="#03d332" />
      ) : (
        <BiDislike fontSize={"16px"} color="#e10000" />
      );
    }
    return isTimeField ? format(new Date(content), "yyyy-MM-dd") : content;
  }


  const words = content.split(" ");
  const truncatedContent =
    words.length > wordsToShow
      ? words.slice(0, wordsToShow).join(" ") + "..."
      : content;

  return words.length > wordsToShow ? (
    <Tooltip title={content} arrow>
      <span>{truncatedContent}</span>
    </Tooltip>
  ) : (
    content
  );
};

const CustomTable = ({
  headings = [],
  data = [],
  pagination = false,
  limit = 10,
  skip = 0,
  total = 0,
  handleChangePage,
  handleChangeRowsPerPage,
}) => {
  const handlePageChange = (event, newPage) => {
    handleChangePage(newPage);
  };

  const handleRowsPerPageChange = (event) => {
    handleChangeRowsPerPage(parseInt(event.target.value, 10));
  };

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{
          maxHeight: 800,
          overflowY: "auto",
          overflowX: "auto",
          padding: 0,
          scrollbarWidth: "thin",
        }}
      >
        <Table stickyHeader aria-label="scrollable table">
          <StyledTableHead>
            <TableRow style={{ position: "sticky" }}>
              <TableCell style={{ background: "var(--primary-color)" }}>
                Index
              </TableCell>
              {headings.map((heading, index) => (
                <TableCell
                  style={{ background: "var(--primary-color)" }}
                  key={index}
                >
                  {heading.label}
                </TableCell>
              ))}
            </TableRow>
          </StyledTableHead>
          <TableBody>
            {data.map((row, rowIndex) => (
              <TableRow key={rowIndex}>
                <TableCell>{skip + rowIndex + 1}.</TableCell>
                {headings.map((heading, colIndex) => (
                  <TableCell key={colIndex} sx={{ whiteSpace: "nowrap" }}>
                    {renderCellContent(
                      row[heading.field],
                      heading.truncate,
                      heading.wordsToShow,
                      heading.isTimeField,
                      heading.isLikeDislike
                    ) || "-"}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {pagination && (
        <TablePagination
          component="div"
          count={total}
          page={skip / limit}
          onPageChange={handlePageChange}
          rowsPerPage={limit}
          onRowsPerPageChange={handleRowsPerPageChange}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      )}
    </>
  );
};

export default CustomTable;
